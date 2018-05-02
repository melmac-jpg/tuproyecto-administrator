/**
* Class FormPageItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageItemView = Backbone.View.extend({
        template: _.template( ($('#add-item-page-tpl').html() || '') ),
        templateActions: _.template( ($('#actions-question-tpl').html() || '') ),
        events: {
            'click .add-group': 'onAddGroup'
        },
        parameters: {
            data: {},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Init collection
            this.formQuestionGroup = new app.FormQuestionGroupsList();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = {};
			attributes['page'] = this.model.get('pagina_grupo_pregunta');

			this.$el.html( this.template(attributes) );
            this.$('.add-actions-container').html( this.templateActions() );

            // reference to elements
            this.$wrapperGroups = this.$('.container-group');
            this.renderGroupList();

			return this;
        },

        // Init view Group list
        renderGroupList: function () {
            var view = new app.FormGroupView({
                el: this.$wrapperGroups,
                model: this.model,
                collection: this.formQuestionGroup,
                parameters: {
                    data: _.extend({}, this.parameters.data)
                }
			});
            view.render();

            this.formQuestionGroup.reset(this.model.get('agrupaciones'));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
                this.formQuestionGroup.add(model);
            });

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: _.extend({}, this.parameters.data, { pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')}),
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-question-group'));
        }
    });

})(jQuery, this, this.document);
