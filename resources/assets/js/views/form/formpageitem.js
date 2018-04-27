/**
* Class FormPageItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageItemView = Backbone.View.extend({
        // tagName: 'section',
        templatePage: _.template( ( $('#add-item-page-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            //
        },
        parameters: {
            data: {},
            groups: [],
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
            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            // Init collection
            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionGroup = new app.FormQuestionGroupsList();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = {};
			attributes['page'] = this.model.get('pagina_grupo_pregunta');

			this.$el.html( this.templatePage(attributes) );
            this.$('.add-actions-container').html( this.templateActions() );

            this.$wrapperGroups = this.$('.add-item-page');
            this.onGroupList();
			return this;
        },

        // Init view Group list
        onGroupList: function () {
            var view = new app.FormGroupView({
                collection: this.formQuestionGroup,
                parameters: {
                    data: {
                        groups: this.parameters.data['groups'],
                        version: this.parameters.data['version']
                    }
                }
			});

            this.$wrapperGroups.append( view.render().el );
            this.formQuestionGroup.reset(this.parameters.data['groups']);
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
        }
    });

})(jQuery, this, this.document);
