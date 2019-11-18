/**
 * Class FormPagesList extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormPagesList = Backbone.View.extend({
        templateCreatePagination: _.template( $('#container-btn-pages-tpl').html() || ''),
        templateActions: _.template( $('#actions-group-tpl').html() || ''),
        templatePage: _.template( $('#container-pages-tpl').html() || ''),
        events: {
            'click .add-page': 'onAddPages',
        },
        parameters: {
            pages: []
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList();

            // Init Wrappers

            this.$titlePagination = $('.title-pagination');

            this.listenTo( this.collection, 'add', this.render );
            this.listenTo( this.collection, 'reset', this.onReset );
        },

        /*
       * Render View Element
       */
        render: function() {
            this.$titlePagination.html( this.templateCreatePagination );

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        onAddPages: function(e) {
            e.preventDefault();

            var attributes = this.model.toJSON(),
                _this = this;

            var page = 0;
            if (!this.parameters.pages.length) {
                if (attributes.paginas.length) {
                    for (var i = 1; i <= attributes.paginas.length; i++) {
                        _this.parameters.pages.push(1);
                    }
                    this.parameters.pages.push(1);
                } else {
                    this.parameters.pages.push(1);
                }
                page = this.parameters.pages.length;
            } else {
                this.parameters.pages.push(1);
                page = this.parameters.pages.length;
            }

            this.$el.find('.content-pages').append(this.templatePage({ pagina: page }));

            var view = new app.FormGroup({
               el: this.$el,
               model: this.model,
               collection: this.collection,
               parameters: {
                page: page
               }
            });

            view.render();
        },

        onAdd: function (model) {
            var page = model.get('pagina_grupo_pregunta'),
                attributes = {};
            _.extend(attributes, this.parameters.data);
            this.$el.append(this.templatePage({ pagina: page }));
            this.$el.find('.page_' + page).html( this.templateActions({ page: page }) );
            
            var view = new app.FormGroup({
                model: model,
                tagName: 'section',
                collection: this.formQuestionGroup,
                parameters: {
                    page: page,
                    data: attributes,
                    grupos: attributes.agrupaciones,
                }
            });

            console.log(view.render().el);

            // this.$el.find('#page_' + page).html('Render correcto ' + page);
        },

        onReset: function(collection) {
            this.$el.html('');
            collection.forEach(this.onAdd, this);
        }
    });
})(jQuery, this, this.document);
